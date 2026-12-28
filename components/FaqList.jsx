import { faqSchema } from "@/lib/novaduo-faq";
import SchemaGraph from "./SchemaGraph";

function emphasized(text) {
  return text.split("**").map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part);
}

function AnswerBlock({ block }) {
  if (typeof block === "string") return <p>{emphasized(block)}</p>;
  if (block.rows) {
    return (
      <table className="w-full table-fixed text-left text-[15px] leading-6 [overflow-wrap:anywhere] md:text-base">
        <caption className="pb-2 text-left font-semibold text-[#1f3d2b]">{block.caption}</caption>
        <tbody>
          {block.rows.map(([label, value]) => (
            <tr key={label} className="border-b border-[#1f3d2b]/10 odd:bg-[#f1f3ec]">
              <th scope="row" className="w-[54%] px-2 py-2.5 font-normal md:px-4">{label}</th>
              <td className="px-2 py-2.5 font-semibold text-[#1f3d2b] md:px-4">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  const List = block.steps ? "ol" : "ul";
  return (
    <List className={"space-y-1 pl-5 " + (block.steps ? "list-decimal" : "list-disc")}>
      {(block.steps ?? block.list).map(item => <li key={item}>{emphasized(item)}</li>)}
    </List>
  );
}

export default function FaqList({ items }) {
  return (
    <div className="faq-list divide-y divide-[#1f3d2b]/15 rounded-3xl bg-white px-4 text-[#1f3d2b] shadow-sm md:px-7">
      {items.map(({ question, answer }) => (
        <details key={question} className="group">
          <summary className="cursor-pointer list-none rounded-lg py-5 focus-visible:outline-[#1f3d2b] focus-visible:outline-offset-4">
            <h3 className="flex items-center justify-between gap-3 text-base font-semibold leading-6 md:text-lg">
              {question}
              <span aria-hidden="true" className="shrink-0 text-2xl font-normal leading-none text-[#54715c]">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </h3>
          </summary>
          <div className="faq-answer space-y-4 pb-6 text-base leading-7 text-black/75">
            {answer.map((block, i) => <AnswerBlock key={i} block={block} />)}
          </div>
        </details>
      ))}
    </div>
  );
}

export function TopicFaq({ items }) {
  return (
    <>
      <SchemaGraph nodes={[faqSchema(items)]} />
      <FaqList items={items} />
      <a className="mt-6 inline-block font-semibold text-[#1f3d2b] underline underline-offset-4" href="/faq">
        Wszystkie pytania o NovaDuo
      </a>
    </>
  );
}
