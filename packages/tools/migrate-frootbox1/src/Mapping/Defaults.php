<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\MigrateFrootbox1\Mapping;

use Frootbox\MigrateFrootbox1\Source\Row;
use Symfony\Component\Yaml\Exception\ParseException;
use Symfony\Component\Yaml\Yaml;

/**
 * Rules for blocks of extensions that many websites of Frootbox 1 shared,
 * e.g. HerrUndFrauPixelExt/BlocksLibrary (decision 0376). Each extension
 * has a file resources/defaults/<Vendor>/<Extension>.yaml in the format of
 * "blocks" in a mapping, pointing at blocks of the library in the base
 * theme. A project only names what it does differently.
 */
final class Defaults
{
    /**
     * The rules by key, e.g. "HerrUndFrauPixelExt/BlocksLibrary/Text"; null leaves a block out.
     *
     * @return array<string, Rule|null>
     *
     * @throws MappingException
     */
    public static function load(?string $folder = null): array
    {
        $folder ??= \dirname(__DIR__, 2) . '/resources/defaults';
        $rules = [];

        $files = glob($folder . '/*/*.yaml');

        foreach (false === $files ? [] : $files as $file) {
            $extension = basename(\dirname($file)) . '/' . basename($file, '.yaml');

            try {
                $data = Row::map(Yaml::parseFile($file));
            } catch (ParseException $exception) {
                throw new MappingException(\sprintf('The defaults %s are no valid YAML: %s', $file, $exception->getMessage()), 0, $exception);
            }

            foreach (Mapping::fromArray(['languages' => ['-' => '-'], 'blocks' => $data['blocks'] ?? []])->blocks as $block => $rule) {
                $rules[$extension . '/' . $block] = $rule;
            }
        }

        ksort($rules);

        return $rules;
    }
}
