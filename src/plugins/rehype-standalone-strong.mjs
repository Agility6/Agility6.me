// CSS :only-child ignores text siblings. Mark only whole bold paragraphs
// at the article root, leaving inline emphasis, quotes and list items alone.
export default function rehypeStandaloneStrong() {
  return (tree) => {
    for (const node of tree.children) {
      if (node.tagName === 'p' && node.children.length === 1 && node.children[0].tagName === 'strong') {
        node.properties['data-standalone-strong'] = ''
      }
    }
  }
}
