import appConfig from "../../config/appConfig";

function Footer() {
  return (
    <footer className="app-footer">
      &copy; {new Date().getFullYear()} {appConfig.appName}. Frontend demo with dummy data.
    </footer>
  );
}

export default Footer;
