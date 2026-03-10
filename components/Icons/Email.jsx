import * as React from "react";
import Svg, { Path } from "react-native-svg";
export const EmailIcon = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 23 18"
    {...props}
  >
    <Path
      stroke="#116DF6"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M3.5 1h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2h-16c-1.1 0-2-.9-2-2V3c0-1.1.9-2 2-2Z"
    />
    <Path
      stroke="#116DF6"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m21.5 3-10 7-10-7"
    />
  </Svg>
);
