/** Label kecil di atas judul halaman (komponen Badge/Produk di Figma). */
export function PageBadge({ children }: { children: string }) {
  return (
    <p className="reveal inline-flex items-center gap-2 rounded-[99px] border-[1.5px] border-solid border-ink bg-paper py-2 pl-3 pr-3.5 text-[12px] font-semibold uppercase leading-none tracking-normal">
      <i className="h-2 w-2 rounded-[50%] bg-blue" />
      {children}
    </p>
  );
}
