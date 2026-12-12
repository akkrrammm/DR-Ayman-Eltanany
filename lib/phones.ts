/** The phone fields of Global Settings → Contact Information. */
export interface PhoneFields {
  phoneDisplay: string;
  phoneHref: string;
  phone2Display: string;
  phone2Href: string;
}

export interface Phone {
  display: string;
  href: string;
}

/** The booking numbers that are set, in order — for call buttons, the footer and location cards. */
export function contactPhones(info: PhoneFields): Phone[] {
  return [
    { display: info.phoneDisplay, href: info.phoneHref },
    { display: info.phone2Display, href: info.phone2Href },
  ].filter((phone) => phone.display && phone.href);
}
