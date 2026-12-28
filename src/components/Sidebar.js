import Modal from "react-modal";
import { MdAddComment, MdClose } from "react-icons/md";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

function SidebarLinks({ onNewChat, onCloseMenu }) {
  return (
    <>
      <Link to="/" className="new-chat" onClick={onNewChat}>
        <img src={logo} alt="" />
        <span>Want new suggestion?</span>
        <MdAddComment aria-hidden="true" />
      </Link>
      <Link to="/history" className="button show-history" onClick={onCloseMenu}>
        Previous Suggestions
      </Link>
    </>
  );
}

// Always visible on a wide screen. On a small screen the menu button opens it on top.
function Sidebar({ isMenuOpen, onCloseMenu, onNewChat }) {
  const links = <SidebarLinks onNewChat={onNewChat} onCloseMenu={onCloseMenu} />;

  return (
    <>
      <aside className="sidebar">{links}</aside>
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
        {links}
      </Modal>
    </>
  );
}

export default Sidebar;
