import { socialIcons } from "../data/data";
import { Link } from "react-router-dom";

export default function SocialIcons() {
  return (
    <>
      <div className="col-lg-3 px-0">{ /* px padding me margin */}
        <div className="d-inline-flex align-items-center py-2">
          {socialIcons.map((val, index) => (
            <div key={index}>
              <Link className="me-3" href="">
                {val.icon}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
