export class StoreCookies {
    constructor() { }

    setCookies(object) {
        for (let i in object) {
            console.log(i, object[i])
            document.cookie = `${i}=${JSON.stringify(object[i])}`
        }
    }

    setUserCookies(user) {
        document.cookie = `user=${JSON.stringify(user)}`
    }

    removeUserCookies() {
        let exMins = 0
        var d = new Date();
        d.setTime(d.getTime() + (exMins * 60 * 1000));
        document.cookie = `user=;expires=${d.toUTCString()};path=/`
    }

    getCookies() {
        let cookiesArr = document.cookie.split(';')
        let allCookies = {};
        cookiesArr.forEach(
            c => {
                let keyVal = c.split('=');
                allCookies[keyVal[0]] = keyVal[1].startsWith('{')?JSON.parse(keyVal[1]):keyVal[1]
            }
        )
        return allCookies;
    }

    removeAllCookies() {
        let cookieArr = document.cookie.split(';')
        let exMins = 0
        cookieArr.forEach(
            c => {
                var d = new Date();
                d.setTime(d.getTime() + (exMins * 60 * 1000));
                document.cookie = `${c};expires=${d.toUTCString()};path=/`
            }
        )
    }
}