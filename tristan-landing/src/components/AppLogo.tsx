type AppLogoProps = {
  src: string;
  size?: number;
};

export default function AppLogo({ src, size = 40 }: AppLogoProps) {
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      draggable={false}
      decoding="async"
      className="block object-contain select-none"
      style={{ width: size, height: size }}
    />
  );
}
