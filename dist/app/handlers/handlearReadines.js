export const handlerReadines = (req, res) => {
    res.send("OK");
    res.set("Content-Type", "text/plain");
    res.set("charset", "utf-8");
    return res;
};
