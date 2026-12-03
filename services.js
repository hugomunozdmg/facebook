function name(params) {

}

function holaClase() {

}

async function doGet(url) {
    const result = await fetch(url)
    return await result.json()
}

async function login() {
    let result = await fetch("/")
    return await result.json()
}