import { useNavigate, useParams } from 'react-router-dom';
import './LanguageButtons.css';

function LanguageButtons() {
    let navigate = useNavigate();
    let params = useParams();

    let languageOptions = [
        { name: 'ALL', param: 'all' },
        { name: 'ENG', param: 'english' },
        { name: 'हिंदी', param: 'hindi' }
    ];

    function handleLangClick(lang) {
        let categoryId = params.categoryId || '';
        console.log("category id:", categoryId);
        if (lang.param === 'all') {

            if (categoryId) {
                navigate('/all/' + categoryId);
            } else {
                navigate('/');
            }
        } else {

            if (categoryId) {
                navigate('/' + lang.param + '/' + categoryId);
            } else {
                navigate('/' + lang.param);
            }
        }
    }

    function isActive(lang) {
        let currentLang = params.language || 'all';


        if (!params.language && lang.param === 'all') {
            return true;
        }

        return currentLang === lang.param;
    }

    return (
        <div className="language-buttons">
            {languageOptions.map((lang) => {
                return (
                    <button
                        key={lang.name}
                        className={"lang-btn" + (isActive(lang) ? " active" : "")}
                        onClick={() => handleLangClick(lang)}
                    >
                        {lang.name}
                    </button>
                );
            })}
        </div>
    );
}

export default LanguageButtons;
