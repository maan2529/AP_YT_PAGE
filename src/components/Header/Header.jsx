import LanguageButtons from '../LanguageButtons/LanguageButtons';
import './Header.css';

function Header() {
    return (
        <div className="header">
            <h1 className="logo">On YouTube</h1>
            <LanguageButtons />
        </div>
    );
}

export default Header;
