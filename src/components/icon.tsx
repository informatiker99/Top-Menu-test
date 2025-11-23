import clsx from "clsx";
import { DynamicIcon, IconName } from "lucide-react/dynamic";
type IconTypes = {
  name: IconName;
  stroke?: string;
  color?: string;
  size?: number;
  className?: string;
};
const DynamicIcons = ({ name, className, color, stroke, size }: IconTypes) => (
  <DynamicIcon
    name={name}
    color={color}
    stroke={stroke}
    size={size}
    className={clsx(className)}
  />
);
export default DynamicIcons;
