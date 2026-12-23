// For GitHub Pages, put the deployed service's public HTTPS origin here.
// Leave blank if Node serves both the store and API. Never put secrets here.
const ORDER_SERVICE = "";
const WHATSAPP_ONLY = !ORDER_SERVICE &&
    (location.protocol === "file:" || location.hostname.endsWith(".github.io"));
