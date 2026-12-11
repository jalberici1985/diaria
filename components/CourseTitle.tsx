/** Nombre del curso: recuadro verde con tipografía de títulos. */
export default function CourseTitle({
  children,
  as: Tag = "h3",
  size = "md",
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg";
}) {
  return (
    <Tag
      className={`rounded-xl bg-titulo font-display font-semibold leading-snug text-white ${
        size === "lg" ? "px-5 py-4 text-2xl sm:text-3xl" : "px-4 py-3 text-[1.2rem]"
      }`}
    >
      {children}
    </Tag>
  );
}
