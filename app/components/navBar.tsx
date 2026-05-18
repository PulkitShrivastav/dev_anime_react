import { useEffect, useState } from "react"
import { useIsLoggedIn } from "~/hooks/useIsLoggedIn"

const NavBar = () => {
    const { status, logOut } = useIsLoggedIn()
    return (
        <div className="flex items-center justify-between px-4 bg-navBackground py-1">
            <div className="exile text-base text-brand">Dev_Anime</div>
            {status ? <div className="flex items-center gap-4 text-navTextColor text-sm quicksand">
                <div className="font-semibold">Username</div>
                <div className="fill-logOutIconFill text-logOutIconFill flex items-center gap-2 text-xs rounded-md bg-logOutButtonBG p-2 
                hover:bg-logOutButtonBG/60 transition duration-500"
                    onClick={() => { logOut() }}>
                    <div className="hidden sm:inline-block">
                        Log Out
                    </div>
                    <svg viewBox="0 -960 960 960" className="h-[0.8rem] w-[0.8rem]">
                        <path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-84 31.5-156.5T197-763l56 56q-44 44-68.5 102T160-480q0 134 93 227t227 93q134 0 227-93t93-227q0-67-24.5-125T707-707l56-56q54 54 85.5 126.5T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-40-360v-440h80v440h-80Z" />
                    </svg>
                </div>
            </div> : null}
        </div>
    )
}

export default NavBar