using System;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;

public static class PortfolioWebBuild
{
    public static void Build()
    {
        var args = Environment.GetCommandLineArgs();
        string scene = ReadArg(args, "-portfolioScene");
        string output = Path.GetFullPath(ReadArg(args, "-portfolioOutput"));
        if (!File.Exists(scene))
            throw new FileNotFoundException("Portfolio scene was not found.", scene);

        PlayerSettings.productName = ReadArg(args, "-portfolioTitle");
        PlayerSettings.WebGL.template = "APPLICATION:Minimal";
        PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Brotli;
        PlayerSettings.WebGL.decompressionFallback = true;
        PlayerSettings.WebGL.threadsSupport = false;
        EditorUserBuildSettings.SetPlatformSettings("WebGL", "CodeOptimization", "disksize");

        var report = BuildPipeline.BuildPlayer(new[] { scene }, output, BuildTarget.WebGL, BuildOptions.None);
        if (report.summary.result != BuildResult.Succeeded)
            throw new InvalidOperationException("Web build result: " + report.summary.result);

        if (Directory.EnumerateFiles(output, "*", SearchOption.AllDirectories)
            .Any(path => new FileInfo(path).Length >= 100L * 1024 * 1024))
            throw new InvalidOperationException("Web build exceeded the GitHub per-file size limit.");

        Debug.Log("PORTFOLIO_WEB_OK " + report.summary.totalSize + " bytes: " + output);
    }

    private static string ReadArg(string[] args, string name)
    {
        int index = Array.IndexOf(args, name);
        if (index < 0 || index + 1 >= args.Length)
            throw new ArgumentException("Missing argument: " + name);
        return args[index + 1];
    }
}
