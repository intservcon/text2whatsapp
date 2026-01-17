(ns text2whatsapp.core
  (:require [clojure.string :as str]))

(def input-el (.getElementById js/document "input"))
(def output-el (.getElementById js/document "output"))

(defn selection []
  (let [start (.-selectionStart input-el)
        end   (.-selectionEnd input-el)]
    {:start start
     :end end
     :text (subs (.-value input-el) start end)}))

(defn apply-format [wrapper]
  (let [{:keys [start end text]} (selection)
        value (.-value input-el)]
    (when (pos? (count text))
      (set! (.-value input-el)
            (str (subs value 0 start)
                 wrapper text wrapper
                 (subs value end)))
      (.dispatchEvent input-el (js/Event. "input")))))

(defn format-bullet []
  (let [lines (str/split-lines (.-value input-el))]
    (set! (.-value input-el)
          (str/join "\n" (map #(str "• " %) lines)))
    (.dispatchEvent input-el (js/Event. "input"))))

(defn whatsapp-convert [text]
  ;; already in WhatsApp syntax – passthrough
  text)

(defn update-output []
  (set! (.-textContent output-el)
        (whatsapp-convert (.-value input-el))))

(.addEventListener input-el "input" update-output)

(doseq [btn (.querySelectorAll js/document ".toolbar button")]
  (.addEventListener
   btn "click"
   (fn []
     (case (.getAttribute btn "data-format")
       "bold"   (apply-format "*")
       "italic" (apply-format "_")
       "strike" (apply-format "~")
       "mono"   (apply-format "```")
       "bullet" (format-bullet)
       nil))))

(.addEventListener
 (.getElementById js/document "copy")
 "click"
 (fn []
   (.writeText js/navigator.clipboard (.-textContent output-el))))

