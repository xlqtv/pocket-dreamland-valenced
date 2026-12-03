import { React, ReactNative as RN } from "@valenced/react"

const h = React.createElement

function SettingsComponent() {
  const [visible, setVisible] = React.useState(false)

  return h(RN.View, {
    style: {
      flex: 1,
      padding: 20
    }
  },
    h(RN.Text, {
      style: {
        color: "#ffffff",
        fontSize: 22,
        marginBottom: 20
      }
    }, "♡ Pocket Dreamland V1.0.3"),

    h(RN.Button, {
      title: "Test heart overlay",
      onPress: () => setVisible(true)
    }),

    h(RN.Modal, {
      visible,
      transparent: true,
      animationType: "none",
      onRequestClose: () => setVisible(false)
    },
      h(RN.Pressable, {
        onPress: () => setVisible(false),
        style: {
          flex: 1,
          alignItems: "center",
          justifyContent: "center"
        }
      },
        h(RN.Text, {
          style: {
            color: "#ffffff",
            fontSize: 48
          }
        }, "♡")
      )
    )
  )
}

export default plugin({
  SettingsComponent,

  start() {
    console.log("Pocket Dreamland V1.0.3 loaded")
  },

  stop() {
    console.log("Pocket Dreamland stopped")
  }
})
