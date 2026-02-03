import mixpanel from "mixpanel-browser";

mixpanel.init("95421f20f5150b704c6172cd616a9351", {
  debug: true,
  autocapture: true,
  api_host: "https://api-eu.mixpanel.com",
});

export default mixpanel;
