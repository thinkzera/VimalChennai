"use client";

import { Disclosure } from "@/app/headlessui";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { FC } from "react";

const DEMO_DATA = [
  {
    name: "Description",
    content:
      "The Psychology of Money by Morgan Housel reveals how our emotions, biases, and personal experiences shape our financial decisions. This bestselling book offers timeless lessons on wealth, greed, and happiness, showing that doing well with money isn't about what you know, but how you behave.",
  },
  {
    name: "Book Details + Care",
    content: `<ul class="list-disc list-inside leading-7">
    <li>Author: Morgan Housel</li>
    <li>
    Pages: 256 | Language: English
    </li>
    <li>
    High-quality paper with durable binding
    </li>
    <li>
    Keep away from moisture, store in cool dry place
    </li>
  </ul>`,
  },

  {
    name: "Format Guide",
    content:
      "Choose the format that suits your reading preference. Paperback is lightweight and portable, Hardcover offers durability and premium feel, Large Print provides enhanced readability for comfortable reading.",
  },
  {
    name: "FAQ",
    content: `
    <ul class="list-disc list-inside leading-7">
    <li>All books are brand new and in perfect condition, eligible for return within 30 days of purchase.</li>
    <li>
    Damaged books during shipping will be replaced free of charge.
    </li>
    <li>
    Want to know our full return policy? Contact customer service.
    </li>
    <li>
    Need help choosing the right format? Our reading guide can help!
    </li>
  </ul>
    `,
  },
];

interface Props {
  panelClassName?: string;
  data?: typeof DEMO_DATA;
}

const AccordionInfo: FC<Props> = ({
  panelClassName = "p-4 pt-3 last:pb-0 text-slate-600 text-sm dark:text-slate-300 leading-6",
  data = DEMO_DATA,
}) => {
  return (
    <div className="w-full rounded-2xl space-y-2.5">
      {/* ============ */}
      {data.map((item, index) => {
        return (
          <Disclosure key={index} defaultOpen={index < 2}>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex items-center justify-between w-full px-4 py-2 font-medium text-left bg-slate-100/80 hover:bg-slate-200/60 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg focus:outline-none focus-visible:ring focus-visible:ring-slate-500 focus-visible:ring-opacity-75 ">
                  <span>{item.name}</span>
                  {!open ? (
                    <PlusIcon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                  ) : (
                    <MinusIcon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                  )}
                </Disclosure.Button>
                <Disclosure.Panel
                  className={panelClassName}
                  as="div"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                ></Disclosure.Panel>
              </>
            )}
          </Disclosure>
        );
      })}

      {/* ============ */}
    </div>
  );
};

export default AccordionInfo;
