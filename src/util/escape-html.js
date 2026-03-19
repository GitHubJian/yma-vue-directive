import xss from 'xss';

const escapeRegexp = /&(?![\w#]+;)|[<>"']/g;
const escapeMap = {
    '<': '&lt;',
    '>': '&gt;',
    '"': '&#34;',
    "'": '&#39;',
    '&': '&amp;',
};

export function escapeHTML(source, whiteList) {
    if (!whiteList) {
        return source.replace(escapeRegexp, match => escapeMap[match]);
    }

    const isArray = whiteList instanceof Array;
    const isObject = whiteList instanceof Object;
    if (
        (isArray && whiteList.length > 10) ||
        (isObject && Object.keys(whiteList).length > 10)
    ) {
        console.error('there are no more than 10 custom tags ');
        return;
    }

    if (isArray) {
        const whitelistJoint = whiteList
            .map(currentValue => `(<\\s*\/?${currentValue}\/?\\s*>)`)
            .join('|');
        const whitelistRegexp = new RegExp(whitelistJoint);
        const sourceEscape = source
            .split(whitelistRegexp)
            .filter(currentValue => currentValue !== undefined)
            .map(currentValue =>
                whitelistRegexp.test(currentValue)
                    ? currentValue
                    : currentValue.replace(
                          escapeRegexp,
                          match => escapeMap[match],
                      ),
            )
            .join('');
        return sourceEscape;
    }

    const isStrictOptions = Object.keys(whiteList).every(
        key => typeof key === 'string' && whiteList[key] instanceof Array,
    );
    if (!isStrictOptions) {
        console.error(
            'Here you need parameters that meet the requirements,  similar to {span: [`img`]}',
        );
        return;
    }

    const options = {
        whiteList: whiteList,
        // 当白名单中配置了style属性时，需要设置css:false, 否则会造成样式丢失
        css: false,
    };
    return xss(source, options);
}
