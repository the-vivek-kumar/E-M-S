import React from 'react'

function Header(props) {
  const LogOutUser = () => {
    localStorage.setItem('logedInUser', '')
    props.changeUser('')
  }

  return (
    <header className="bg-zinc-950 mx-10 rounded-2xl mb-10 ">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
        <div>
          <h1 className="text-white text-lg sm:text-xl md:text-2xl font-bold leading-tight">
            Hello
            <span className="block text-2xl sm:text-3xl md:text-4xl mt-1">
              {props.data?.firstname ?? 'Vivek Kumar'} 🫡
            </span>
          </h1>
        </div>

        <div className="w-full sm:w-auto">
          <button
            onClick={LogOutUser}
            className="w-full sm:w-auto text-white bg-zinc-700 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg active:scale-95 text-sm sm:text-base md:text-lg"
            aria-label="Log out"
          >
            Log Out
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
