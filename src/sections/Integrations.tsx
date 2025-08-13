import Tag from "@/components/Tag";
import Image from "next/image";
// import { div } from "framer-motion/client";
import figmaIcon from '@assets/images/figma-logo.svg';

import notionIcon from '@assets/images/notion-logo.svg';
import slackIcon from '@assets/images/slack-logo.svg';
import githubIcon from '@assets/images/github-logo.svg';
import framerIcon from '@assets/images/framer-logo.svg';
import relumeIcon from '@assets/images/relume-logo.svg';

const integrations = [
    { name: "Figma", icon: figmaIcon,description: "Figma is a collaborative interface design tool." },
    { name: "Notion", icon: notionIcon, description: "Notion is an all-in-one workspace for notes and docs." },
    { name: "Slack", icon: slackIcon, description: "Slack is a powerful team communication platform." },
    { name: "Relume", icon: relumeIcon, description: "Relume is a no-code website builder and design system." },
    { name: "Framer", icon: framerIcon, description: "Framer is a professional website prototyping tool." },
    { name: "GitHub", icon: githubIcon, description: "GitHub is the leading platform for code collaboration." },
];

export default function Integrations() {
    return <section className="py-24 overflow-hidden">
        <div className="container">
            <Tag>Integrations</Tag>
            <h2 className="text-6xl font-medium mt-6">Plays well with <span className="text-lime-400">others</span></h2>
            <p className="text-white/50 mt-4 text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci distinctio ex cumque,
                 reiciendis nulla expedita quis beatae doloribus reprehenderit ipsa exercitationem,
                  similique totam! Assumenda magnam exercitationem </p>
        </div>
        <div className="h-[400px] mt-8 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
        <div className="flex flex-col gap-4 pb-4">
            {integrations.map(inter =>(
                <div key={inter.name} className="bg-neutral-900 border border-x-white/10 rounded-3xl p-6">
<div className="flex justify-center"><Image 
className="size-24"
src={inter.icon} alt="logo"/></div>
<h3 className="text-3xl text-center mt-6">{inter.name}</h3>
<p className="text-center text-white/50 mt-2 ">{inter.description}</p>
                </div>
            ))}
        </div></div>
    </section>
}
