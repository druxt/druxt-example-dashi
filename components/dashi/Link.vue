<!-- What is inside it, as a link when there is an address. With none, it is
     in the element `tag` names, or has nothing around it.

     Druxt's resolveLink() says how an address is reached: by the router for a
     page of this site, and as a plain link for a file or another site. Druxt
     Menu's links follow the same rules. -->
<script>
import { getFrontendUrl, resolveLink } from 'druxt'
import { linkable } from '~/utils/dashi'

export default {
  functional: true,
  props: {
    tag: { type: String, default: '' },
    url: { type: String, default: '' },
  },
  render(h, { children, data, parent, props: { tag, url } }) {
    if (!linkable(url)) {
      const type = tag === 'button' ? 'button' : undefined
      return tag ? h(tag, { ...data, attrs: { type, ...data.attrs } }, children) : children
    }
    const { baseUrl, proxy } = parent.$druxt.settings
    const { href, to } = resolveLink(url, {
      baseUrl,
      filesProxy: (proxy || {}).files,
      frontendUrl: getFrontendUrl(parent.$ssrContext),
    })
    return to
      ? h('NuxtLink', { ...data, props: { to } }, children)
      : h('a', { ...data, attrs: { ...data.attrs, href } }, children)
  },
}
</script>
