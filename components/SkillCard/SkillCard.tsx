import { skills } from "@/lib/constants";

export default function SkillCards() {
    return (
        <ul className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {skills.map(({ title, icon: Icon }) => (
                <li className="flex items-center gap-3 text-sm font-medium" key={title}>
                    <span className="grid size-9 place-items-center rounded-lg bg-white text-slate-900" aria-hidden>
                        <Icon size={24} />
                    </span>
                    {title}
                </li>
            ))}
        </ul>
    );
}
