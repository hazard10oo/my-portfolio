const items = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "JavaScript",
  "REST APIs",
  "Git",
  "Responsive design",
];

function Marquee() {
  return (
    <div className="flex h-[76px] items-center overflow-hidden bg-ink text-[28px] font-bold text-lime">
      <div className="flex w-max">
        {/* two copies for the seamless GSAP loop later */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap">
                {item}
                <span aria-hidden="true" className="mx-10 text-xl">
                  ✺
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
