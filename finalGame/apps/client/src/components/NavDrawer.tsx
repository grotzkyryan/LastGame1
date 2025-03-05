import BusinessCenterIcon from '@mui/icons-material/BusinessCenterOutlined';
import Help from '@mui/icons-material/HelpOutlined';

export default function NavDrawer(){



    return (
        <div className="drawer">
            <input id="my-drawer" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content">
                <div className="navbar bg-base-100 shadow-sm">
                    <div className="flex-1">
                        <a className="btn btn-ghost text-xl">daisyUI</a>
                    </div>
                    <div className="flex-none">
                        <ul className="menu menu-horizontal px-1">
                            <li><label htmlFor="my-drawer" className="btn btn-primary drawer-button"><BusinessCenterIcon /></label></li>
                            <li><label htmlFor="my-drawer" className="btn btn-primary drawer-button"><Help /></label></li>
                        </ul>
                    </div>
                </div>  
            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
                    {/* Sidebar content components here: inventory, settings, or stats */}
                </div>
            </div>
        </div>
    )       
}