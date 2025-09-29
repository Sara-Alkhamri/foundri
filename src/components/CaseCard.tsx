"use client";
import { motion } from "framer-motion";

export type Case = {
    title: string;
    tag: string;
    image: string; // path in /public or remote URL
    href?: string;
};

type Props = {
    item: Case;
    i: number;
};

export default function CaseCard({ item, i }: Props) {
    return (
        <motion.a
            href={item.href || "#"}
            className="group block rounded-2xl overflow-hidden bg-neutral-900"
            initial={{ scale: 0.98, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 * i }}
        >
            <div
                className="aspect-[16/10] bg-neutral-800"
                style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />
            <div className="p-4 md:p-5 flex items-center justify-between">
                <div>
                    <div className="text-sm uppercase tracking-widest opacity-70">
                        {item.tag}
                    </div>
                    <h3 className="text-lg md:text-xl font-medium">{item.title}</h3>
                </div>
                <span className="text-xs opacity-70 group-hover:opacity-100 transition">
                    View →
                </span>
            </div>
        </motion.a>
    );
}
