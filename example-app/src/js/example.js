import { RawHttp } from 'capacitor-raw-http';

window.testEcho = () => {
    const inputValue = document.getElementById("echoInput").value;
    RawHttp.echo({ value: inputValue })
}
