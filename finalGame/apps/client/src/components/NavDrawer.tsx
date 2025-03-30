import BusinessCenterIcon from "@mui/icons-material/BusinessCenterOutlined";
import Help from "@mui/icons-material/HelpOutlined";
import StatsMenu from "./StatsMenu";
import HelpMenu from "./HelpMenu";

export default function NavDrawer() {
  return (
    <div className="drawer">
      <input id="help-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Stats drawer */}
        <div className="drawer">
          <input id="stats-drawer" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content">
            {/* Page content */}
            <div className="navbar bg-base-100 shadow-sm">
              <div className="flex-1">
                <span className="text-2xl font-bold text-amber-900 m-2">
                  LastGame
                </span>
              </div>
              <div className="flex-none">
                <ul className="menu menu-horizontal px-1 gap-2">
                  <li>
                    <label
                      htmlFor="stats-drawer"
                      className="btn btn-primary drawer-button"
                    >
                      <BusinessCenterIcon />
                    </label>
                  </li>
                  <li>
                    <label
                      htmlFor="help-drawer"
                      className="btn btn-primary drawer-button"
                    >
                      <Help />
                    </label>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="drawer-side">
            <label
              htmlFor="stats-drawer"
              aria-label="close sidebar"
              className="drawer-overlay"
            ></label>
            <div className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
              {/* Sidebar content components here: inventory, settings, or stats */}
              <StatsMenu />
            </div>
          </div>
        </div>
        {/* end Stats drawer */}
      </div>
      <div className="drawer-side">
        <label
          htmlFor="help-drawer"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
          {/* Sidebar content components here: inventory, settings, or stats */}
          <HelpMenu />
        </div>
      </div>
    </div>
  );
}
