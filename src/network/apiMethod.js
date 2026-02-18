
export const Method = {
    GET(builder, url, header) {
        return builder.query({
            query: (params) => {
                let finalUrl = url;
                if (params && typeof params === 'object') {
                    const queryString = Object.entries(params)
                        .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
                        .join('&');
                    if (queryString) {
                        finalUrl = `${url}?${queryString}`;
                    }
                }
                return {
                    url: finalUrl,
                    method: 'GET',
                    headers: header,
                };
            },
        });
    },
    POST(builder, url, header) {
        return builder.mutation({
            query: (body) => ({
                url: url,
                method: 'POST',
                body: body,
                headers: header,
                formData: true,
            }),
        });
    },
    PUT(builder, url, header) {
        return builder.mutation({
            query: (body) => ({
                url: url,
                method: 'PUT',
                body: body,
                headers: header,
            }),
        });
    },
    DELETE(builder, url, header) {
        return builder.mutation({
            query: (body) => ({
                url: url,
                method: 'DELETE',
                body: body,
                headers: header,
            }),
        });
    },
};
