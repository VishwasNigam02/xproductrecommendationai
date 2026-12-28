import Modal from "react-modal";
import { MdAddComment, MdClose } from "react-icons/md";
import logo from "../assets/logo.svg";

function SidebarButtons({ onNewChat, onShowHistory }) {
  return (
    <>
      <button type="button" className="new-chat" onClick={onNewChat}>
        <img src={logo} alt="" />
        <span>Want new suggestion?</span>
        <MdAddComment aria-hidden="true" />
      </button>
      <button type="button" className="button show-history" onClick={onShowHistory}>
        Previous Suggestions
      </button>
    </>
  );
}

// Always visible on a wide screen. On a small screen the menu button opens it on top.
function Sidebar({ isMenuOpen, onCloseMenu, onNewChat, onShowHistory }) {
  const buttons = (
    <SidebarButtons onNewChat={onNewChat} onShowHistory={onShowHistory} />
  );

  return (
    <>
      <aside className="sidebar">{buttons}</aside>
      <Modal
        isOpen={isMenuOpen}
        onRequestClose={onCloseMenu}
        contentLabel="Menu"
        className="drawer"
        overlayClassName="overlay"
      >
        <button type="button" className="close-menu" onClick={onCloseMenu}>
          Close <MdClose aria-hidden="true" />
        </button>
        {buttons}
      </Modal>
    </>
  );
}

export default Sidebar;
