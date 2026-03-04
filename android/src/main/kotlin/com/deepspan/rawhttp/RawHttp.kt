package com.deepspan.rawhttp

import android.util.Log

class RawHttp {

    fun echo(value: String?): String? {
        Log.i("Echo", value ?: "null")

        return value
    }
}
