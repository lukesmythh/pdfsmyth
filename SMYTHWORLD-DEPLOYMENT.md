# PDF SMYTHWORLD

This deployment is operated and customised by [SmythWorld IT Solutions](https://smythworld.netlify.app). It is based on the open-source BentoPDF project; original copyright and applicable licences remain in effect. The public corresponding source is this repository.

Netlify: `npm run build`, publish `dist`. The build runs the original project production pipeline with simple mode, branded logo, owner stars disabled, and local site URL, then creates independent public branding, source/licence/support pages and removes upstream promotional pages and links. The logo is stored locally. The PDF tools and their existing pinned npm/CDN engine dependencies remain unchanged. Any timestamp or signature certificate-chain requests requiring a CORS proxy require a properly secured, independently operated proxy; this fork does not fall back to the upstream proxy.

Do not delete LICENSE, third-party notices or vendor licences. Test PDF text editing (including Bengali), annotation, export, merge, OCR, mobile views and advanced tools after every deployment. The public branding script is deliberately limited to public output; never perform a blanket rename of library package names, internal IDs or engine sources.

