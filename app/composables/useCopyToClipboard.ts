// app/composables/useCopyToClipboard.ts
import { ref } from 'vue'

export const useCopyToClipboard = () => {
  const isCopied = ref(false)
  const copyError = ref('')

  const copy = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        // 現代瀏覽器的標準做法 (需在 HTTPS 或 localhost 下)
        await navigator.clipboard.writeText(text)
        isCopied.value = true
      } else {
        // 降級方案 (Fallback)：建立隱藏的 textarea 來複製
        const textArea = document.createElement('textarea')
        textArea.value = text
        textArea.style.position = 'absolute'
        textArea.style.left = '-999999px'
        document.body.prepend(textArea)
        textArea.select()
        document.execCommand('copy')
        textArea.remove()
        isCopied.value = true
      }

      // 3 秒後重置複製狀態
      setTimeout(() => {
        isCopied.value = false
      }, 3000)
      
      return true
    } catch (err) {
      console.error('複製失敗:', err)
      copyError.value = '複製失敗，請手動複製'
      return false
    }
  }

  return { copy, isCopied, copyError }
}