interface NumberedFeatureProps {
  number: string;
  title: string;
  description: string;
}

export function NumberedFeature({ number, title, description }: NumberedFeatureProps) {
  return (
    <div className="flex gap-4">
      <span className="grid h-[46px] w-[46px] flex-none place-items-center rounded-sm bg-brand-blue/10 font-display text-sm font-extrabold text-brand-blue">
        {number}
      </span>
      <div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
    </div>
  );
}
