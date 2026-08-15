import { Link, NavLink } from "react-router-dom"
import useAuth from "../../hooks/useAuth"

import logo from '../../assets/food-logo.png'

const Header = () => {
    const { user, logOut } = useAuth();
    const links = <>
        <li><NavLink to={'/'} className={'font-bold bg-[#c79b3b] ml-4 text-white'}>Home</NavLink></li>
        <li><NavLink to={'/meals'} className={'font-bold bg-[#c79b3b] ml-4 text-white'}>Meals</NavLink></li>
        <li><NavLink to={'/upcoming-meals'} className={'font-bold bg-[#c79b3b] ml-4 text-white'}>Upcoming</NavLink></li>
        <li><NavLink to={'/checkout'} className={'font-bold bg-[#c79b3b] ml-4 text-white'}>Checkout</NavLink></li>
        <li><NavLink to={'/contact'} className={'font-bold bg-[#c79b3b] ml-4 text-white'}>Contact</NavLink></li>
    </>
    return (
        
        <div className="">
            <div className="bg-[#f5eedf] border-b-2 border-[#dcd3b6]">
                <div className="navbar container mx-auto z-10  bg-opacity-90 ">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                                {links}
                            </ul>
                        </div>
                        <Link to={'/'}><img src={logo} className="w-24 cursor-pointer" alt="" /></Link>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            {links}
                        </ul>
                    </div>
                    <div className="navbar-end">

                        {/* <label className="cursor-pointer grid place-items-center mr-5">
                        <input type="checkbox" value="halloween" className="toggle theme-controller bg-base-content row-start-1 col-start-1 col-span-2" />
                        <svg className="col-start-1 row-start-1 stroke-base-100 fill-base-100" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>
                        <svg className="col-start-2 row-start-1 stroke-base-100 fill-base-100" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                    </label> */}

                        <button className="btn btn-ghost btn-circle text-black">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                                <span className="badge badge-xs badge-primary indicator-item"></span>
                            </div>
                        </button>

                        {
                            user ?
                                <div className="dropdown dropdown-end">
                                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                        <div className="w-10 rounded-full">
                                            <img alt="Tailwind CSS Navbar component" src={user?.photoURL} />
                                        </div>
                                    </div>
                                    <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
                                        <p className="text-center font-bold">{user?.displayName}</p>
                                        <li><Link to={'/dashboard'}>Dashboard</Link></li>
                                        <li onClick={logOut}><a>Logout</a></li>
                                    </ul>
                                </div>
                                :
                                <Link to={'/login'} className="btn bg-[#c79b3b] hover:bg-[#c79b3b] text-white">Join Us</Link>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header