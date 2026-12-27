import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";

const socials = [
  { label: "Facebook", Icon: FaFacebookF },
  { label: "Instagram", Icon: FaInstagram },
  { label: "X", Icon: FaXTwitter },
  { label: "YouTube", Icon: FaYoutube },
  { label: "TikTok", Icon: FaTiktok },
];

export default function Footer() {
  return (
    <footer className="bg-[#030408] font-nunito text-white mt-10">
      <div className="container mx-auto flex flex-col items-center gap-6 px-8 py-10">
        <p className="text-center">
          <span className="text-gray-400">Address:</span> 5611 Wellington Road,
          Gainesville, VA 20155
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {socials.map(({ label, Icon }) => (
            <a
              key={label}
              href="/"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 hover:bg-pink"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <p className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        Copyright © {new Date().getFullYear()} AppShop. All Rights Reserved
      </p>
    </footer>
  );
}
