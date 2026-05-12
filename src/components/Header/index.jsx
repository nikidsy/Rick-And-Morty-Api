import logoGitHub from '../../assets/images/logoGitHub.svg'
import './style.css'

export const Header = () => {
    return (
        <header>
            <div className="header-wrapper">
                <a href="https://github.com/nikidsy" target={"_blank"}>
                    <span>nikidsy</span>
                    <img src={logoGitHub} alt="Logo GitHub" />
                </a>
            </div>
        </header>
    )
}
