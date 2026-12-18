export type ShapeMarkName =
  | "compass"
  | "layers"
  | "chevrons"
  | "prism"
  | "hub"
  | "node"
  | "cross"
  | "spark"
  | "arch";

const SHAPE_PATHS: Record<ShapeMarkName, string> = {
  compass:
    "m152 70.059 49.539-49.54 33.941 33.942L185.941 104H256v48h-70.059l49.539 49.539-33.941 33.941L152 185.941V256h-48v-70.059L54.46 235.48l-33.94-33.941L70.059 152H0v-48h70.059l-49.54-49.54 33.942-33.94L104 70.059V0h48Z",
  layers:
    "M64 256H0v-64h64Zm96 0H96v-96H0V96h160Zm96 0h-64V64H0V0h256Z",
  chevrons:
    "M128 192 0 256v-64l128-64Zm128 0-128 64v-64l128-64ZM128 64v64L0 64V0Zm128 0v64L128 64V0Z",
  prism:
    "M144 256H27.598L144 139.598Zm112-48.5L200 256V56H0L48 0h208ZM0 204.402V112h92.402Z",
  hub:
    "M192 256H64v-64h128ZM64 192H0V64h64Zm192 0h-64V64h64Zm-128-88c13.255 0 24 10.745 24 24s-10.745 24-24 24-24-10.745-24-24 10.745-24 24-24m64-40H64V0h128Z",
  node:
    "M64 192h192v64H0V0h64Zm192-32H96V0h160ZM176 48c-17.673 0-32 14.327-32 32s14.327 32 32 32 32-14.327 32-32-14.327-32-32-32",
  cross:
    "M112 32H54.627L128 105.373 201.373 32H144V0h112v112h-32V54.627L150.627 128 224 201.373V144h32v112H144v-32h57.373L128 150.627 54.627 224H112v32H0V144h32v57.373L105.373 128 32 54.627V112H0V0h112Z",
  spark:
    "M128 0c19.68 0 36.04 14.213 39.377 32.934 15.597-10.879 37.217-9.36 51.133 4.556s15.434 35.535 4.556 51.132C241.787 91.96 256 108.32 256 128s-14.213 36.04-32.935 39.377c10.879 15.597 9.361 37.217-4.555 51.133s-35.536 15.434-51.133 4.555C164.04 241.787 147.68 256 128 256s-36.041-14.213-39.378-32.935c-15.597 10.879-37.216 9.361-51.132-4.555s-15.435-35.536-4.556-51.133C14.213 164.04 0 147.68 0 128s14.213-36.04 32.934-39.378c-10.878-15.597-9.36-37.216 4.556-51.132s35.535-15.435 51.132-4.556C91.96 14.213 108.32 0 128 0",
  arch:
    "M128 128c0 70.692-57.308 128-128 128 0-70.692 57.308-128 128-128m0 0c70.692 0 128 57.308 128 128-70.692 0-128-57.308-128-128M0 0c70.692 0 128 57.308 128 128C57.308 128 0 70.692 0 0m256 0c0 70.692-57.308 128-128 128C128 57.308 185.308 0 256 0",
};

export function ShapeMark({
  name,
  className = "w-8 h-8",
}: {
  name: ShapeMarkName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={SHAPE_PATHS[name]} />
    </svg>
  );
}

/**
 * Crisp 2x2 architectural shape tile composition inspired by Shapes.gallery
 * using Quantira Technologies' cobalt, ice-cyan, and slate palette.
 */
export function BrandShapesGrid({ compact = false }: { compact?: boolean }) {
  const tileSize = compact ? "w-14 h-14 p-3" : "w-20 h-20 sm:w-24 sm:h-24 p-4 sm:p-5";
  return (
    <div
      className="inline-grid grid-cols-2 gap-2 p-2.5 bg-[#0b111e] border border-white/15"
      aria-hidden="true"
    >
      <div className={`${tileSize} bg-[#0b56b8] text-white flex items-center justify-center`}>
        <ShapeMark name="layers" className="w-full h-full" />
      </div>
      <div className={`${tileSize} bg-[#101829] border border-white/15 text-[#38bdf8] flex items-center justify-center`}>
        <ShapeMark name="compass" className="w-full h-full" />
      </div>
      <div className={`${tileSize} bg-[#101829] border border-white/15 text-[#7dd3fc] flex items-center justify-center`}>
        <ShapeMark name="chevrons" className="w-full h-full" />
      </div>
      <div className={`${tileSize} bg-[#f8fafc] text-[#0b56b8] flex items-center justify-center`}>
        <ShapeMark name="arch" className="w-full h-full" />
      </div>
    </div>
  );
}
