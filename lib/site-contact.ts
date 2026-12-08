export const publicContactEmail = "xia.business.systems@gmail.com";

export const publicContactMailto = `mailto:${publicContactEmail}`;

export const googlePlayPackageId = "com.ecpmbazaar.diagnosis";

export const googlePlayUrl = `https://play.google.com/store/apps/details?id=${googlePlayPackageId}`;

export function googlePlayUtmUrl(medium: string, campaign = "web_to_app_2027") {
  const params = new URLSearchParams({
    id: googlePlayPackageId,
    utm_source: "ecpmbazaar_web",
    utm_medium: medium,
    utm_campaign: campaign
  });
  return `https://play.google.com/store/apps/details?${params.toString()}`;
}
