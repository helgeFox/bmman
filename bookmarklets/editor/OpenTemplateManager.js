import { getHref, isVueditor } from '../_shared/editor.js'
import { replaceIf, newWindow } from '../_shared/utils.js'

const href = getHref(window.document)
let newUrl = replaceIf('#create/', '#extended/', href)
if (!newUrl) newUrl = replaceIf('#createad/', '#extended/', href)
if (!newUrl) newUrl = replaceIf('#createcompositead/', '#extended/', href)
if (isVueditor(newUrl)) {
  newUrl = replaceIf('//static-publish.', '//html5-publish.', newUrl)
  newUrl = replaceIf('/vueditor/', '/editor/', newUrl)
}
if (newUrl && newUrl.length >= 0)
  newWindow(window, newUrl)
else alert('Klarte ikke parse url skikkelig (' + href + ')')
