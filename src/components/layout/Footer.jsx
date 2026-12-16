import appConfig from "../../config/appConfig";

function Footer() {
  return (
    <footer className="app-footer">
      &copy; {new Date().getFullYear()} {appConfig.appName}. All rights reserved.
    </footer>
  );
}

export default Footer;
