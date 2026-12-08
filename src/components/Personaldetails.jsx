import { MapPin, Phone, Mail, Languages, User } from "lucide-react";
import { profile } from "../data/profile";

export const PersonalDetails = () => {
  const items = [
    { icon: User, label: "Name", value: profile.name },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Languages, label: "Languages", value: profile.languages.join(" · ") },
  ];

  return (
    <div className="card p-7 h-full">
      <h3 className="text-lg font-semibold text-white mb-6">Personal details</h3>
      <dl className="space-y-4">
        {items.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex items-center gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-accent">
              <Icon size={18} />
            </span>
            <div className="min-w-0">
              <dt className="text-xs uppercase tracking-wider text-gray-500">{label}</dt>
              <dd className="truncate text-sm text-gray-200">
                {href ? (
                  <a href={href} className="hover:text-white">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
};
