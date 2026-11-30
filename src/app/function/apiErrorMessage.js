/** სერვერის შეცდომიდან იღებს მომხმარებლისთვის გასაგებ ტექსტს */
export function apiErrorMessage(e, fallback, localization) {
    const translate = localization?.translate ?? (message => message);
    if (e.status === 0)
        return localization?.network ?? 'სერვერთან კავშირი ვერ მოხერხდა. სცადეთ მოგვიანებით.';
    const body = e.error;
    if (typeof body === 'string' && body.trim())
        return translate(body.trim());
    if (typeof body?.message === 'string' && body.message.trim())
        return translate(body.message.trim());
    if (typeof body?.title === 'string' && !body?.errors)
        return translate(body.title);
    // ASP.NET ValidationProblemDetails: { errors: { Field: ['msg'] } }
    if (body?.errors) {
        const first = Object.values(body.errors).flat()[0];
        if (first)
            return translate(first);
    }
    if (e.status === 409)
        return localization?.conflict ?? 'ამ ელფოსტით ანგარიში უკვე არსებობს.';
    return fallback;
}
