package com.yourcompany.rawhttp

import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.getcapacitor.JSObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

@CapacitorPlugin(name = "RawHttp")
class RawHttpPlugin : Plugin() {

    @PluginMethod
    fun postFile(call: PluginCall) {
        val urlString = call.getString("url")
        val filePath = call.getString("filePath")
        val headers = call.getObject("headers")

        if (urlString == null) {
            call.reject("Missing 'url'")
            return
        }
        if (filePath == null) {
            call.reject("Missing 'filePath'")
            return
        }

        val file = if (filePath.startsWith("file://")) {
            File(java.net.URI(filePath))
        } else {
            File(filePath)
        }

        if (!file.exists()) {
            call.reject("File not found at: ${file.absolutePath}")
            return
        }

        val fileBytes = file.readBytes()

        thread {
            try {
                val url = URL(urlString)
                val connection = url.openConnection() as HttpURLConnection
                connection.requestMethod = "POST"
                connection.doOutput = true
                connection.connectTimeout = 30000
                connection.readTimeout = 30000

                if (headers != null) {
                    val keys = headers.keys()
                    while (keys.hasNext()) {
                        val key = keys.next()
                        connection.setRequestProperty(key, headers.getString(key))
                    }
                }

                connection.outputStream.use { it.write(fileBytes) }

                val status = connection.responseCode
                val responseBody = try {
                    if (status in 200..299) {
                        connection.inputStream.bufferedReader().readText()
                    } else {
                        connection.errorStream?.bufferedReader()?.readText() ?: ""
                    }
                } catch (e: Exception) { "" }

                connection.disconnect()

                val result = JSObject()
                result.put("status", status)
                result.put("data", responseBody)

                if (status in 200..299) {
                    call.resolve(result)
                } else {
                    call.reject("HTTP $status", status.toString())
                }

            } catch (e: Exception) {
                call.reject("Network error: ${e.localizedMessage}")
            }
        }
    }
}