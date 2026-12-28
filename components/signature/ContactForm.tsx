import Script from "next/script";

const id = "uR1ufiWZL8phbU8FHexg";

/**
 * The 360GrowthLab form. Its script moves the frame into a wrapper of its own and
 * sets the height to fit, so the frame needs a plain parent that React never changes.
 * The minimum height holds the space until then.
 *
 * That script also hides the frame until it hears back from the form, and sometimes
 * never does (slow connections, a second visit). `contact-embed` keeps it in view.
 */
export function ContactForm() {
  return (
    <div className="contact-embed min-h-[660px]">
      <iframe
        src={`https://links.360growthlab.com/widget/form/${id}`}
        style={{ width: "100%", height: 660, border: "none", borderRadius: 8 }}
        id={`inline-${id}`}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Prepare Message Form Rehman Ali"
        data-height="492"
        data-layout-iframe-id={`inline-${id}`}
        data-form-id={id}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Contact form"
      />
      <Script src="https://links.360growthlab.com/js/form_embed.js" />
    </div>
  );
}
