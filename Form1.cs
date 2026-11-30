using System.Diagnostics;

namespace BirthdayLauncher
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
            BuildLauncher();
        }
        private void BuildLauncher()
        {
            // Form Settings
            this.Text = "DS Birthday Mission";
            this.Size = new Size(750, 450);
            this.StartPosition = FormStartPosition.CenterScreen;
            this.BackColor = Color.FromArgb(5, 10, 20);

            // Title Label
            Label title = new Label();

            title.Text = "DS BIRTHDAY // SECRET MISSION";
            title.ForeColor = Color.Lime;
            title.Font = new Font("Consolas", 22, FontStyle.Bold);
            title.TextAlign = ContentAlignment.MiddleCenter;
            title.Size = new Size(700, 100);
            title.Location = new Point(20, 70);

            // Start Button
            Button startButton = new Button();

            startButton.Text = "START MISSION";
            startButton.Size = new Size(250, 65);
            startButton.Location = new Point(240, 210);

            startButton.BackColor = Color.FromArgb(0, 30, 20);
            startButton.ForeColor = Color.Lime;
            startButton.FlatStyle = FlatStyle.Flat;
            startButton.FlatAppearance.BorderColor = Color.Lime;
            startButton.Font = new Font("Consolas", 16, FontStyle.Bold);

            // Button Click Event
            startButton.Click += StartButton_Click;

            // Add Controls
            this.Controls.Add(title);
            this.Controls.Add(startButton);
        }

        private void StartButton_Click(object sender, EventArgs e)
        {
            // Website file ka path
            string htmlPath = Path.Combine(
                AppContext.BaseDirectory,
                "BirthdayWebsite",
                "index.html"
            );

            // Check HTML file
            if (File.Exists(htmlPath))
            {
                try
                {
                    Process.Start(new ProcessStartInfo
                    {
                        FileName = htmlPath,
                        UseShellExecute = true
                    });
                }
                catch (Exception ex)
                {
                    MessageBox.Show(ex.Message);
                }
            }
            else
            {
                MessageBox.Show(
                    "Birthday Website Not Found!",
                    "Error"
                );
            }
        }
    }
}
