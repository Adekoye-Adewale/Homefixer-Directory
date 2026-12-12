import React from "react";
import Link from "next/link";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetTrigger } from "@/components/ui/sheet";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { MenuIcon } from "lucide-react";
import { MenuLink } from "./menuTypes";
import { contactMenuItems, whoWeAreMenuItems } from "@/contents/menu";
import SubmitYourBizBtn from "../buttons/submitYourBizBtn";

type NavProps = {
    value: string;
    title: string;
    MenuItems: MenuLink[];
};

type MobileMenuProps = {
    exploreMenuItems: MenuLink[];
};

export default function MobileMenu({ exploreMenuItems }: MobileMenuProps) {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <MenuIcon />
            </SheetTrigger>
            <SheetContent>
                <MenuAccordion exploreMenuItems={exploreMenuItems} />
            </SheetContent>
        </Sheet>
    );
}

const MenuAccordion = ({ exploreMenuItems }: MobileMenuProps) => {
    const navLists = [
        {
            value: "item-1",
            title: "Who We Are",
            MenuItem: whoWeAreMenuItems,
        },
        {
            value: "item-2",
            title: "Explore",
            MenuItem: exploreMenuItems.map((item) => ({
                title: item.title,
                slug: `/category/${item.slug}`,
            })),
        },
        {
            value: "item-3",
            title: "Contact",
            MenuItem: contactMenuItems,
        },
    ];

    return (
        <div className="flex flex-col h-full justify-between py-10 px-5 overflow-y-auto">
            <div>
                <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                    {navLists.map((list) => (
                        <Navs
                            key={list.value}
                            value={list.value}
                            title={list.title}
                            MenuItems={list.MenuItem}
                        />
                    ))}
                </Accordion>
                <SheetClose asChild>
                    <Link href="/blog" className="font-bold text-sm hover:underline">
                        Blog
                    </Link>
                </SheetClose>
            </div>
            <SheetFooter>
                <SheetClose asChild>
                    <SubmitYourBizBtn />
                </SheetClose>
            </SheetFooter>
        </div>
    );
};

const Navs = ({ value, title, MenuItems }: NavProps) => {
    return (
        <AccordionItem value={value}>
            <AccordionTrigger className="font-bold">{title}</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
                {MenuItems.map((menu) => (
                    <SheetClose key={menu.title} asChild>
                        <Link href={menu.slug} className="text-sm">
                            {menu.title}
                        </Link>
                    </SheetClose>
                ))}
            </AccordionContent>
        </AccordionItem>
    );
};
