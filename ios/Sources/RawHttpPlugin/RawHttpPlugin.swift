import Capacitor
import Foundation

@objc(RawHttpPlugin)
public class RawHttpPlugin: CAPPlugin, CAPBridgedPlugin {

    public let identifier = "RawHttpPlugin"
    public let jsName = "RawHttp"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "postFile", returnType: CAPPluginReturnPromise)
    ]

    @objc func postFile(_ call: CAPPluginCall) {
        guard let urlString = call.getString("url"),
              let url = URL(string: urlString) else {
            call.reject("Missing or invalid 'url'")
            return
        }

        guard let filePath = call.getString("filePath") else {
            call.reject("Missing 'filePath'")
            return
        }

        let fileURL: URL
        if filePath.hasPrefix("file://") {
            fileURL = URL(string: filePath)!
        } else {
            fileURL = URL(fileURLWithPath: filePath)
        }

        guard FileManager.default.fileExists(atPath: fileURL.path) else {
            call.reject("File not found at: \(fileURL.path)")
            return
        }

        guard let fileData = try? Data(contentsOf: fileURL) else {
            call.reject("Could not read file at: \(fileURL.path)")
            return
        }

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.httpBody = fileData
        request.timeoutInterval = 30

        if let headers = call.getObject("headers") {
            for (key, value) in headers {
                if let stringValue = value as? String {
                    request.setValue(stringValue, forHTTPHeaderField: key)
                }
            }
        }

        let task = URLSession.shared.dataTask(with: request) { data, response, error in
            if let error = error {
                call.reject("Network error: \(error.localizedDescription)")
                return
            }

            guard let httpResponse = response as? HTTPURLResponse else {
                call.reject("Invalid response")
                return
            }

            let responseBody = data.flatMap {
                String(data: $0, encoding: .utf8)
            } ?? ""

            if httpResponse.statusCode >= 200 && httpResponse.statusCode < 300 {
                call.resolve([
                    "status": httpResponse.statusCode,
                    "data": responseBody
                ])
            } else {
                call.reject(
                    "HTTP \(httpResponse.statusCode)",
                    "\(httpResponse.statusCode)",
                    nil,
                    [
                        "status": httpResponse.statusCode,
                        "data": responseBody
                    ]
                )
            }
        }
        task.resume()
    }
}