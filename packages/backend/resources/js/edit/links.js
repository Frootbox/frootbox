/**
 * The stored value of a link field from the address of the link dialog:
 * a page, a file of the media library (decision 0383) or a URL.
 */
export function linkValue(href) {
    if (href.startsWith('page:')) {
        return { target: href };
    }

    return href.startsWith('media:') ? { media: href.slice(6) } : { url: href };
}

/** The address of the link dialog for a stored value, see linkValue(). */
export function linkHref(value) {
    return value?.target ?? (value?.media ? 'media:' + value.media : null) ?? value?.url ?? '';
}
