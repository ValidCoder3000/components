import Button from "./Button";
function Banner (props){
    return (
        <div>
            <h1>{props.title}</h1>
            <h2>{props.bannerText}</h2>
            <div>
                <Button className={props.text[0].className} text={props.text[0].text}/>
                <Button className={props.text[1].className} text={props.text[1].text}/>
            </div>
        </div>
    );

}

export default Banner;