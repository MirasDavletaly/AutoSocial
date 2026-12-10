const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

// No page may frame the dashboard (clickjacking: framed clicks count as same-origin).
const SECURITY_HEADERS = {
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

function isLoopbackHost(host) {
  const normalized = String(host || "").trim().toLowerCase().replace(/^\[|\]$/g, "");
  return normalized === "127.0.0.1" || normalized === "localhost" || normalized === "::1";
}

function hostnameOf(hostHeader) {
  try {
    return new URL(`http://${hostHeader}`).hostname;
  } catch {
    return "";
  }
}

function getHeader(headers, name) {
  if (!headers) return "";
  if (typeof headers.get === "function") {
    return headers.get(name) || "";
  }
  return headers[name.toLowerCase()] || headers[name] || "";
}

function hasSameHost(urlValue, host) {
  if (!urlValue || !host || urlValue === "null") {
    return false;
  }

  try {
    const parsed = new URL(urlValue);
    return parsed.host.toLowerCase() === String(host).toLowerCase();
  } catch {
    return false;
  }
}

function isAllowedDashboardRequest({ method, headers, allowRemote = false }) {
  // DNS rebinding: a hostile domain re-pointed at 127.0.0.1 still sends its own name
  // in Host (and matching Origin), so a local-only dashboard answers loopback names only.
  if (!allowRemote && !isLoopbackHost(hostnameOf(getHeader(headers, "host")))) {
    return false;
  }

  if (SAFE_METHODS.has(String(method || "").toUpperCase())) {
    return true;
  }

  const host = getHeader(headers, "host");
  const origin = getHeader(headers, "origin");
  const referer = getHeader(headers, "referer");
  const fetchSite = getHeader(headers, "sec-fetch-site").toLowerCase();

  if (origin) {
    return hasSameHost(origin, host);
  }

  if (referer) {
    return hasSameHost(referer, host);
  }

  if (fetchSite === "cross-site") {
    return false;
  }

  return true;
}

function createDashboardRequestGuard({ allowRemote = false } = {}) {
  return (req, res, next) => {
    res.set(SECURITY_HEADERS);
    if (isAllowedDashboardRequest({ method: req.method, headers: req.headers, allowRemote })) {
      next();
      return;
    }

    res.status(403).json({
      ok: false,
      error: "Cross-origin or non-local dashboard requests are blocked.",
    });
  };
}

module.exports = {
  createDashboardRequestGuard,
  isAllowedDashboardRequest,
  isLoopbackHost,
};
