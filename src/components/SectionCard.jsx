function SectionCard({ title, subtitle, rightSlot, children, className = "" }) {
  return (
    <section className={`soft-card p-5 md:p-6 ${className}`}>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="section-title">{title}</h3>
          {subtitle && <p className="section-subtitle mt-1.5">{subtitle}</p>}
        </div>
        {rightSlot && <div>{rightSlot}</div>}
      </div>

      {children}
    </section>
  );
}

export default SectionCard;