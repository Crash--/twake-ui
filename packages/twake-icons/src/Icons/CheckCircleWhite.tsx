// Automatically created, please run `scripts/generate-svgr.sh ` to regenerate;
import * as React from "react";
import type { SVGProps } from "react";
function SvgCheckCircleWhite({
  iconRef,
  ...props
}: SVGProps<SVGSVGElement> & {
  iconRef?: React.Ref<SVGSVGElement>,
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      ref={iconRef}
      {...props}
    >
      <circle cx={8} cy={8} r={8} />
      <path
        fill="#fff"
        d="m6.88 11.68 5.64-5.64-1.12-1.12-4.52 4.52L4.6 7.16 3.48 8.28z"
      />
    </svg>
  );
}
export default SvgCheckCircleWhite;

