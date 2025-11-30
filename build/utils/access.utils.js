import { accessSync } from 'fs';
function isExist(path) {
    try {
        accessSync(path);
        return true;
    }
    catch (e) {
        return false;
    }
}
export default isExist;
